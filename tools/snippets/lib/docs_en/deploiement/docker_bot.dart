import 'dart:io';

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

// #region main
void main() async {
  final client = ClientBuilder().build();

  Future<void> shutdown(ProcessSignal signal) async {
    await client.dispose();
    exit(0);
  }

  ProcessSignal.sigint.watch().listen(shutdown);
  ProcessSignal.sigterm.watch().listen(shutdown);
  client.register(PingCommand.new);
  await client.init();
}
// #endregion
