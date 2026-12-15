import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class ThreadOpened extends GuildThreadCreateEvent {
  @override
  Future<void> handle(Guild guild, ThreadChannel channel) async {
    final system = await guild.channels.resolveSystemChannel();
    await system?.send(MessageBuilder.text('Nouveau fil : <#${channel.id}>'));
  }
}
