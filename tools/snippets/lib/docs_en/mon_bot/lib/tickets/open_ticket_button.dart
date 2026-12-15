import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class OpenTicketButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_ticket';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket opened.'),
      ephemeral: true,
    );
  }
}
