
import 'package:mineral/api.dart';

final class StatusSubCommand implements SubCommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    await ctx.interaction.reply(builder: MessageBuilder.text('All good.'));
  }

  @override
  SubCommandBuilder build() {
    return SubCommandBuilder()
      ..setName('status')
      ..setDescription('Show the bot status')
      ..setHandle(handle);
  }
}

final class AdminCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('admin')
      ..setDescription('Server administration')
      ..registerSubCommand(StatusSubCommand.new);
  }
}
