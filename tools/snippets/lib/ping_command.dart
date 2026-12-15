import 'package:mineral/api.dart';

// #region ping_command
final class PingCommand implements CommandDeclaration {
  Future<void> handle(ctx, CommandOptions options) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Pong!')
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
// #endregion
