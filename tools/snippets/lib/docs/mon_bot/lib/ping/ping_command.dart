import 'package:mineral/api.dart';

final class PingCommand implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Pong, ${ctx.member.username}!'),
    );
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('ping')
      ..setDescription('Reply with pong')
      ..setHandle(handle);
  }
}
