import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

import 'ping_listener.dart';

void main() {
  late TestBot bot;

  setUp(() async => bot = await TestBot.create());
  tearDown(() => bot.dispose());

  test('répond pong', () async {
    bot.events.register(PingListener());

    await bot.simulateCommand('ping', invokedBy: TestUserBuilder().build());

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
