#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>

@interface OffscreenWindow : NSWindow
@end

@interface WebkitHost : NSObject <WKNavigationDelegate>
- (instancetype)initWithWidth:(double)w height:(double)h;
- (void)gotoUrl:(NSString *)url reply:(void (^)(NSDictionary *))reply;
- (void)resizeWidth:(double)w height:(double)h reply:(void (^)(NSDictionary *))reply;
- (void)evalExpr:(NSString *)expr reply:(void (^)(NSDictionary *))reply;
- (void)capturePng:(void (^)(NSDictionary *))reply;
@end
