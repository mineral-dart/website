import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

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

// #region autocomplete
final class DailyQuota implements Guard {
  final Map<String, int> _uses = {};

  @override
  MessageBuilder? check(GuardedInteraction interaction) {
    if (interaction.isAutocomplete) {
      return null;
    }

    final uses = (_uses[interaction.userId.value] ?? 0) + 1;
    if (uses > 3) {
      return MessageBuilder.text('Vous avez utilisé cette commande 3 fois.');
    }

    _uses[interaction.userId.value] = uses;
    return null;
  }
}
// #endregion

// #region event
final class CloseTicket extends GuildButtonClickEvent implements Guarded {
  @override
  String? get customId => 'ticket:close';

  @override
  List<Guard> get guards => [
        RequirePermissions([Permission.manageChannels]),
      ];

  @override
  Future<void> handle(GuildButtonContext ctx) =>
      ctx.interaction.reply(builder: MessageBuilder.text('Ticket fermé.'));
}
// #endregion
