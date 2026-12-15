import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

final class PingListener extends OnCommandListener {
  @override
  String get command => 'ping';

  @override
  Future<void> handle(CommandInvocation invocation) async {
    await TestInteractionResponder.reply(
      interactionId: invocation.interactionId,
      token: invocation.token,
      content: 'pong',
    );
  }
}

void main() {
  // #region test
  late TestBot bot;
  setUp(() async => bot = await TestBot.create());
  tearDown(() => bot.dispose());

  test('replies pong', () async {
    bot.events.register(PingListener());
    await bot.whenCommand('ping').expectReply(content: 'pong');
  });
  // #endregion
}
