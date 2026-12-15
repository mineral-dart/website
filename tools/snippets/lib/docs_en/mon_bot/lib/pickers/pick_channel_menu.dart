import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class PickChannelMenu extends GuildChannelSelectEvent {
  @override
  String? get customId => 'pick_channel';

  @override
  Future<void> handle(
    GuildSelectContext ctx,
    List<GuildChannel> channels,
  ) async {
    final member = await ctx.resolveMember();
    final guild = await ctx.resolveServer();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        '${member?.username} picked ${channels.first.name} on ${guild?.name}.',
      ),
      ephemeral: true,
    );
  }
}
