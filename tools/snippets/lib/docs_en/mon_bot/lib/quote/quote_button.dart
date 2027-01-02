import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class QuoteButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'quote';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final message = await ctx.resolveMessage();
    final channel = await ctx.resolveChannel<GuildTextChannel>();
    if (message == null || channel == null) {
      return;
    }


    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Message ${message.id} in channel ${channel.name}: ${message.content}',
      ),
      ephemeral: true,
    );
  }
}
