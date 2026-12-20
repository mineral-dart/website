import 'package:mineral/api.dart';

void registerVoiceStatus(Client client) {
  // #region voice_status
  client.events.guild.voiceChannelStatusUpdate((guild, channel, status) async {
    client.logger.info('Statut de ${channel.name} : ${status ?? 'aucun'}');
  });

  client.events.guild.channelInfo((guild, channels) async {
    for (final info in channels) {
      client.logger.info(
        '${info.channelId} : ${info.status ?? 'aucun statut'}',
      );
    }
  });

  client.events.guild.threadListSync((threads, guild) async {
    client.logger.info('${threads.length} fils synchronisés sur ${guild.name}');
  });
  // #endregion
}

Future<void> askChannelInfo(Guild guild) async {
  // #region request_channel_info
  guild.requestChannelInfo();
  // #endregion
}
