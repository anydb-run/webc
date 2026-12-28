#import <objc/message.h>
#import "view.h"

static const CGFloat OFFSCREEN_POS = -16000.0;

@implementation OffscreenWindow
// Prevent AppKit from snapping the offscreen window back onto the visible screen.
- (NSRect)constrainFrameRect:(NSRect)frameRect toScreen:(NSScreen *)screen {
  (void)screen;
  return frameRect;
}
- (NSWindowOcclusionState)occlusionState {
  return NSWindowOcclusionStateVisible;
}
@end

@implementation WebkitHost {
  OffscreenWindow *_window;
  WKWebView *_web;
  void (^_navReply)(NSDictionary *);
}

- (instancetype)initWithWidth:(double)w height:(double)h {
  self = [super init];
  if (!self) return nil;

  NSRect rect = NSMakeRect(OFFSCREEN_POS, OFFSCREEN_POS, w, h);
  _window = [[OffscreenWindow alloc]
      initWithContentRect:rect
                styleMask:NSWindowStyleMaskBorderless
                  backing:NSBackingStoreBuffered
                    defer:NO
                   screen:[NSScreen mainScreen]];
  _window.releasedWhenClosed = NO;
  _window.ignoresMouseEvents = YES;
  _window.hasShadow = NO;
  _window.opaque = YES;
  _window.alphaValue = 1.0;
  _window.backgroundColor = [NSColor whiteColor];
  _window.collectionBehavior = NSWindowCollectionBehaviorCanJoinAllSpaces |
                               NSWindowCollectionBehaviorStationary |
                               NSWindowCollectionBehaviorIgnoresCycle;
  [_window setFrameOrigin:NSMakePoint(OFFSCREEN_POS, OFFSCREEN_POS)];

  WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];
  cfg.websiteDataStore = [WKWebsiteDataStore nonPersistentDataStore];
  cfg.suppressesIncrementalRendering = NO;

  _web = [[WKWebView alloc] initWithFrame:NSMakeRect(0, 0, w, h)
                            configuration:cfg];
  _web.navigationDelegate = self;
  // Disable occlusion throttling so WebGPU and rAF keep running offscreen.
  SEL occ = NSSelectorFromString(@"_setWindowOcclusionDetectionEnabled:");
  if ([_web respondsToSelector:occ]) {
    ((void (*)(id, SEL, BOOL))objc_msgSend)(_web, occ, NO);
  }
  [_window.contentView addSubview:_web];
  // Keep WebKit's Metal compositor active without activating the app or stealing focus.
  [_window orderFrontRegardless];
  return self;
}

- (void)finishNav:(NSDictionary *)payload {
  if (!_navReply) return;
  void (^cb)(NSDictionary *) = _navReply;
  _navReply = nil;
  cb(payload);
}

- (void)gotoUrl:(NSString *)url reply:(void (^)(NSDictionary *))reply {
  if (_navReply) {
    [self finishNav:@{@"ok": @NO, @"error": @"Navigation superseded"}];
  }
  NSURL *target = [NSURL URLWithString:url];
  if (!target) {
    reply(@{@"ok": @NO, @"error": @"Invalid URL"});
    return;
  }
  _navReply = [reply copy];
  [_web loadRequest:[NSURLRequest requestWithURL:target]];
}

- (void)webView:(WKWebView *)webView
    didFinishNavigation:(WKNavigation *)navigation {
  (void)webView;
  (void)navigation;
  [self finishNav:@{@"ok": @YES}];
}

- (void)webView:(WKWebView *)webView
    didFailNavigation:(WKNavigation *)navigation
            withError:(NSError *)error {
  (void)webView;
  (void)navigation;
  [self finishNav:@{
    @"ok": @NO,
    @"error": error.localizedDescription ?: @"Navigation failed"
  }];
}

- (void)webView:(WKWebView *)webView
    didFailProvisionalNavigation:(WKNavigation *)navigation
                       withError:(NSError *)error {
  (void)webView;
  (void)navigation;
  [self finishNav:@{
    @"ok": @NO,
    @"error": error.localizedDescription ?: @"Provisional navigation failed"
  }];
}

- (void)resizeWidth:(double)w height:(double)h reply:(void (^)(NSDictionary *))reply {
  [_window setContentSize:NSMakeSize(w, h)];
  [_window setFrameOrigin:NSMakePoint(OFFSCREEN_POS, OFFSCREEN_POS)];
  [_web setFrame:NSMakeRect(0, 0, w, h)];
  reply(@{@"ok": @YES});
}

- (void)evalExpr:(NSString *)expr reply:(void (^)(NSDictionary *))reply {
  NSString *body = [NSString
      stringWithFormat:
          @"try{return JSON.stringify([true,await (%@\n)])}"
           "catch(e){return JSON.stringify([false,String(e)+String(e?.stack||'')])}",
          expr ?: @"null"];
  [_web callAsyncJavaScript:body
                  arguments:nil
                    inFrame:nil
             inContentWorld:WKContentWorld.pageWorld
          completionHandler:^(id result, NSError *error) {
            if (error) {
              reply(@{
                @"ok": @NO,
                @"error": error.localizedDescription ?: @"JavaScript error"
              });
              return;
            }
            NSString *json =
                [result isKindOfClass:[NSString class]] ? result : @"[true,null]";
            reply(@{@"ok": @YES, @"json": json});
          }];
}

- (void)capturePng:(void (^)(NSDictionary *))reply {
  WKSnapshotConfiguration *cfg = [[WKSnapshotConfiguration alloc] init];
  cfg.rect = _web.bounds;
  cfg.afterScreenUpdates = YES;
  [_web takeSnapshotWithConfiguration:cfg
                    completionHandler:^(NSImage *image, NSError *error) {
                      if (error || !image) {
                        reply(@{
                          @"ok": @NO,
                          @"error": error.localizedDescription ?: @"Snapshot failed"
                        });
                        return;
                      }
                      NSRect rect = NSMakeRect(0, 0, image.size.width, image.size.height);
                      CGImageRef cg = [image CGImageForProposedRect:&rect
                                                            context:nil
                                                              hints:nil];
                      if (!cg) {
                        reply(@{@"ok": @NO, @"error": @"Failed to extract CGImage"});
                        return;
                      }
                      NSBitmapImageRep *rep =
                          [[NSBitmapImageRep alloc] initWithCGImage:cg];
                      NSData *png =
                          [rep representationUsingType:NSBitmapImageFileTypePNG
                                            properties:@{}];
                      if (!png) {
                        reply(@{@"ok": @NO, @"error": @"Failed to encode PNG"});
                        return;
                      }
                      NSString *b64 = [png base64EncodedStringWithOptions:0];
                      reply(@{@"ok": @YES, @"png": b64});
                    }];
}

@end
