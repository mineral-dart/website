import 'package:mineral/api.dart';

void daily(Client client) {
  // #region cooldown
  client.commands.declare((command) {
    command
      ..setName('daily')
      ..setDescription('Récupérer la récompense du jour')
      ..addGuard(Cooldown(const Duration(hours: 24)))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(
          builder: MessageBuilder.text('Récompense du jour récupérée.'),
        );
      });
  });
  // #endregion
}

void customCooldown(CommandDeclarationBuilder command) {
  // #region cooldown_refusal
  command.addGuard(
    Cooldown(
      const Duration(minutes: 5),
      per: CooldownScope.channel,
      refusal: (interaction, availableAt) {
        final seconds = availableAt.millisecondsSinceEpoch ~/ 1000 + 1;
        return MessageBuilder.text('Revenez <t:$seconds:R>.');
      },
    ),
  );
  // #endregion
}

void several(CommandDeclarationBuilder command) {
  // #region several
  command
    ..addGuard(RequirePermissions([Permission.manageMessages]))
    ..addGuard(Cooldown(const Duration(seconds: 30)));
  // #endregion
}
