import 'package:mineral/api.dart';
import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

Future<void> close(CommandContext ctx, CommandOptions options) async {
  final confirmed = await ctx.interaction.confirm(
    builder: MessageBuilder.text('Close the ticket?'),
  );
  if (confirmed) {
    await ctx.interaction.editReply(builder: MessageBuilder.text('closed'));
  }
}

void main() {
  test('/close', () async {
    final bot = await TestBot.create();
    addTearDown(bot.dispose);
    bot.client.commands.declare((command) {
      command
        ..setName('close')
        ..setDescription('Close')
        ..setHandle(close);
    });

    // #region confirmation
    final user = TestUserBuilder().build();
    final command = bot.simulateCommand('close', invokedBy: user);
    await bot.simulateConfirmation(confirmed: true);
    await command;

    expect(
      bot.actions.interactionReplies,
      contains(isInteractionReplied(content: 'closed')),
    );
    // #endregion
  });
}
