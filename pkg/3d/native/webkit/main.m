#import <stdio.h>
#import <stdlib.h>
#import "view.h"

static dispatch_queue_t g_out_q;

static void writeJson(NSDictionary *dict) {
  dispatch_async(g_out_q, ^{
    @autoreleasepool {
      NSError *err = nil;
      NSData *data = [NSJSONSerialization dataWithJSONObject:dict
                                                     options:0
                                                       error:&err];
      if (!data) return;
      fwrite(data.bytes, 1, data.length, stdout);
      fputc('\n', stdout);
      fflush(stdout);
    }
  });
}

int main(int argc, const char *argv[]) {
  @autoreleasepool {
    double width = argc > 1 ? strtod(argv[1], NULL) : 480.0;
    double height = argc > 2 ? strtod(argv[2], NULL) : 480.0;
    if (width <= 0) width = 480.0;
    if (height <= 0) height = 480.0;

    g_out_q = dispatch_queue_create("webc.webkit.out", DISPATCH_QUEUE_SERIAL);
    NSApplication *app = [NSApplication sharedApplication];
    // Run without Dock icon, menu bar switch, or focus theft.
    [app setActivationPolicy:NSApplicationActivationPolicyProhibited];

    WebkitHost *host = [[WebkitHost alloc] initWithWidth:width height:height];
    writeJson(@{@"ready": @YES});

    dispatch_async(
        dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{
          char *line = NULL;
          size_t cap = 0;
          ssize_t len;
          while ((len = getline(&line, &cap, stdin)) >= 0) {
            @autoreleasepool {
              if (len == 0) continue;
              NSData *raw = [NSData dataWithBytes:line length:(NSUInteger)len];
              NSError *err = nil;
              id obj = [NSJSONSerialization JSONObjectWithData:raw
                                                       options:0
                                                         error:&err];
              if (![obj isKindOfClass:[NSDictionary class]]) {
                writeJson(@{@"ok": @NO, @"error": @"Invalid JSON command"});
                continue;
              }
              NSDictionary *req = (NSDictionary *)obj;
              NSNumber *req_id = req[@"id"];
              NSString *cmd = req[@"cmd"];
              void (^reply)(NSDictionary *) = ^(NSDictionary *body) {
                NSMutableDictionary *out = [body mutableCopy];
                if (req_id) out[@"id"] = req_id;
                writeJson(out);
              };
              dispatch_async(dispatch_get_main_queue(), ^{
                if (![cmd isKindOfClass:[NSString class]]) {
                  reply(@{@"ok": @NO, @"error": @"Invalid command"});
                } else if ([cmd isEqualToString:@"goto"]) {
                  [host gotoUrl:req[@"url"] reply:reply];
                } else if ([cmd isEqualToString:@"resize"]) {
                  double w = [req[@"width"] doubleValue];
                  double h = [req[@"height"] doubleValue];
                  [host resizeWidth:w > 0 ? w : 480.0
                             height:h > 0 ? h : 480.0
                              reply:reply];
                } else if ([cmd isEqualToString:@"eval"]) {
                  [host evalExpr:req[@"expr"] reply:reply];
                } else if ([cmd isEqualToString:@"shot"]) {
                  [host capturePng:reply];
                } else if ([cmd isEqualToString:@"quit"]) {
                  reply(@{@"ok": @YES});
                  dispatch_async(g_out_q, ^{ exit(0); });
                } else {
                  reply(@{@"ok": @NO, @"error": @"Unknown command"});
                }
              });
            }
          }
          free(line);
          // Exit when parent closes stdin so no orphan runner remains.
          dispatch_async(dispatch_get_main_queue(), ^{ exit(0); });
        });

    [app run];
  }
  return 0;
}
