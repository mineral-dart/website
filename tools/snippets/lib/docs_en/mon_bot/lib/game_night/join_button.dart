import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

final class JoinButton implements InteractiveButton {
  @override
  String get customId => 'event_join';

  @override
  Button build() => Button.success(customId, label: "I'm in");

  @override
  Future<void> handle(ButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text("You're signed up."),
      ephemeral: true,
    );
  }
}
