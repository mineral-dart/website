import 'package:mineral/api.dart';

final class QuoteCommand implements MessageCommand {
  Future<void> handle(MessageCommandContext ctx, CommandOptions options) async {
    final message = ctx.target;

    await ctx.interaction.reply(
      builder: MessageBuilder.text('> ${message.content}'),
    );
  }

  @override
  MessageCommandBuilder build() {
    return MessageCommandBuilder()
      ..setName('Quote')
      ..setHandle(handle);
  }
}
