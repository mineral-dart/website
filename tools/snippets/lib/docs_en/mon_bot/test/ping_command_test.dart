import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/ping/ping_command.dart';

void main() {
  late TestBot bot;

  setUp(() async => bot = await TestBot.create());
  tearDown(() => bot.dispose());

  test('PingCommand replies pong', () async {
    final alice = TestUserBuilder().withUsername('alice').build();
    final guild = TestGuildBuilder()
        .withName('Mineral HQ')
        .ownedBy(alice)
        .build();

    bot.client.register<PingCommand>(PingCommand.new);

    await bot.simulateCommand('ping', invokedBy: alice, in_: guild);

    expect(
      bot.actions.interactionReplies,
      contains(isInteractionReplied(content: 'Pong, alice!')),
    );
    expect(bot.errors, isEmpty);
  });
}
