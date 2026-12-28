import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/tickets/require_staff.dart';

final class TakeTicketButton implements InteractiveButton, Guarded {
  @override
  String get customId => 'ticket:take';

  @override
  List<Guard> get guards => [RequireStaff(Snowflake('1091121140090535970'))];

  @override
  Button build() => Button.primary(customId, label: 'Take the ticket');

  @override
  Future<void> handle(ButtonContext ctx) async {
    await ctx.interaction.update(
      builder: MessageBuilder.text('Ticket taken by ${ctx.member?.username}.'),
    );
  }
}
