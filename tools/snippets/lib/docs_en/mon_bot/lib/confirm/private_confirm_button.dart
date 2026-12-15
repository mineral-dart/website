import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class PrivateConfirmButton extends PrivateButtonClickEvent {
  @override
  String? get customId => 'confirm';

  @override
  Future<void> handle(PrivateButtonContext ctx) async {
    await ctx.interaction.reply(builder: MessageBuilder.text('Confirmed.'));
  }
}
