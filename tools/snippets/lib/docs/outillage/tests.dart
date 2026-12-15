// #region listener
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
// #endregion

// #region test
void main() {
  late TestBot bot;

  setUp(() async => bot = await TestBot.create());
  tearDown(() => bot.dispose());

  test('répond pong', () async {
    bot.events.register(PingListener());

    await bot.simulateCommand('ping', invokedBy: UserBuilder().build());

    expect(
      bot.actions.interactionReplies,
      contains(isInteractionReplied(content: 'pong')),
    );
    expect(bot.errors, isEmpty);
  });

  test('avec le DSL', () async {
    bot.events.register(PingListener());

    await bot.whenCommand('ping').expectReply(content: 'pong');
  });
}
// #endregion
