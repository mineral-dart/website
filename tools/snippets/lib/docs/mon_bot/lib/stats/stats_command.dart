import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

final class StatsCommand with Logger, State implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    logger.info('/stats demandé par ${ctx.member.username}');
    // state.read<...>() : voir la page États globaux.

    await ctx.interaction.reply(builder: MessageBuilder.text('…'));
  }

  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('stats')
    ..setDescription('Affiche les statistiques')
    ..setHandle(handle);
}
