import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final closeTicket = CustomIdPattern('ticket:close:{ticketId}');

Button closeTicketButton(Snowflake ticketId) =>
    Button.danger(closeTicket.build({'ticketId': ticketId}), label: 'Fermer');

final class CloseTicketButton extends GuildButtonClickEvent {
  @override
  String? get customId => closeTicket.pattern;

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final params = closeTicket.parse(ctx.customId);
    final ticketId = params.require<Snowflake>('ticketId');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket $ticketId fermé.'),
    );
  }
}
