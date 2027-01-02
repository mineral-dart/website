import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

final class LocateButton implements InteractiveButton {
  @override
  String get customId => 'locate';

  @override
  Button build() => Button.secondary(customId, label: 'Où suis-je ?');

  @override
  Future<void> handle(ButtonContext ctx) async {
    if (ctx is! GuildButtonContext) {
      return;
    }

    final channel = await ctx.resolveChannel<GuildTextChannel>();
    if (channel == null) {
      return;
    }

    await ctx.interaction.reply(
      builder: MessageBuilder.text('Salon : ${channel.name}'),
      ephemeral: true,
    );
  }
}
