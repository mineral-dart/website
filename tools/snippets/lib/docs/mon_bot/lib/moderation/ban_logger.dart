import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class BanLogger extends GuildBanAddEvent {
  @override
  Future<void> handle(User user, Guild guild) async {
    final channel = await guild.channels.resolveSystemChannel();
    await channel?.send(MessageBuilder.text('${user.username} a été banni.'));
  }
}
