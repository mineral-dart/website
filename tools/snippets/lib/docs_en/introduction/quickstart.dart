// #region quickstart
import 'package:mineral/api.dart';

final class PingCommand implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    await ctx.interaction.reply(builder: MessageBuilder.text('Pong!'));
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('ping')
      ..setDescription('Replies with Pong!')
      ..setHandle(handle);
  }
}

void main() async {
  final client = ClientBuilder().build();

  client.register(PingCommand.new);
  await client.init();
}
// #endregion
