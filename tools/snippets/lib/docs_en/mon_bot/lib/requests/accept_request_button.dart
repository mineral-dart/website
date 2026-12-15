import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class AcceptRequestButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'request_accept';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Request accepted.'),
      ephemeral: true,
    );
  }
}
