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
    final guild = await ctx.resolveGuild();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        '${ctx.member.username} a choisi ${channels.first.name} sur ${guild.name}.',
      ),
      ephemeral: true,
    );
  }
}
