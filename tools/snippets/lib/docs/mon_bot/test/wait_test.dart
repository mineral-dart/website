import 'package:mineral/api.dart';
import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

import 'package:mineral_landing_snippets/docs/composants/interactifs.dart';

void main() {
  test('/event waits for the name', () async {
    // #region intents
    final bot = await TestBot.create(
      intents: Intent.guildMessages | Intent.messageContent,
    );
    // #endregion
    addTearDown(bot.dispose);
    bot.client.commands.declare((command) {
      command
        ..setName('event')
        ..setDescription('Create an event')
        ..setHandle(createEvent);
    });

    // #region message
    final user = TestUserBuilder().build();
    final guild = TestGuildBuilder().ownedBy(user).build();

    await bot.simulateCommand('event', invokedBy: user, in_: guild);
    await bot.simulateMessage('Soirée jeux', from: user, in_: guild);

    expect(
      bot.actions.interactionReplies,
      contains(isInteractionReplied(content: 'Événement créé : Soirée jeux')),
    );
    // #endregion
  });
}
