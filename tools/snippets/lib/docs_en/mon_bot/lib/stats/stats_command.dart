import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

final class StatsCommand with Logger, State implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    logger.info('/stats requested by ${ctx.member.username}');
    // state.read<...>(): see the Global states page.

    await ctx.interaction.reply(builder: MessageBuilder.text('…'));
  }

  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('stats')
    ..setDescription('Shows the statistics')
    ..setHandle(handle);
}
