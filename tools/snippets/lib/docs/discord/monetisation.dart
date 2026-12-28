import 'package:mineral/api.dart';

// #region guard
final premium = Snowflake('1091121140090535999');

void declareStats(Client client) {
  client.commands.declare((command) {
    command
      ..setName('stats')
      ..setDescription('Statistiques détaillées')
      ..addGuard(RequirePremium(premium))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(
          builder: MessageBuilder.text('Voici vos statistiques.'),
        );
      });
  });
}
// #endregion

// #region read
Future<void> export(GuildCommandContext ctx, CommandOptions options) async {
  final rows = ctx.hasEntitlement(premium) ? 1000 : 10;
  await ctx.interaction.reply(builder: MessageBuilder.text('$rows'));
}
// #endregion

void customRefusal(CommandDeclarationBuilder command) {
  // #region refusal
  command.addGuard(
    RequirePremium(
      premium,
      refusal: (interaction) =>
          MessageBuilder.text('Cette commande demande l\'offre premium.')
            ..addButton(Button.premium(premium.value)),
    ),
  );
  // #endregion
}

void events(Client client) {
  // #region event
  client.events.entitlementCreate((entitlement) async {
    final userId = entitlement.userId;
    if (userId == null) {
      return;
    }

    final user = await client.rest.user.get(userId.value, false);
    final dm = await user?.createDm();
    await dm?.send(MessageBuilder.text('Merci pour votre achat !'));
  });
  // #endregion
}
