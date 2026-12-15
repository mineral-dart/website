import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class MemberJoin extends GuildMemberAddEvent {
  @override
  Future<void> handle(Member member, Guild guild) async {
    final channel = await guild.channels.resolveSystemChannel();
    if (channel == null) {
      return;
    }

    await channel.send(
      MessageBuilder.text('Welcome to ${guild.name}, ${member.username}!'),
    );
  }
}
