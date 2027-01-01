import 'package:mineral/api.dart';

Future<void> voiceContext(Member member) async {
  // #region context
  final voice = await member.resolveVoiceContext();
  if (!voice.isOnVoiceChannel) {
    return;
  }

  await voice.mute(reason: 'Bruit de fond');
  await voice.move('1091121140090535960');
  await voice.disconnect();
  // #endregion
}

void voiceEvents(Client client) {
  // #region events
  client.events.voiceJoin((state) async {
    final member = await state.resolveMember();
    final channel = await state.resolveChannel();
    client.logger.info('${member?.username} a rejoint ${channel?.name}');
  });

  client.events.voiceLeave((state) async {
    client.logger.info('${state.userId} a quitté ${state.channelId}');
  });
  // #endregion
}

Future<void> voiceChannel(GuildVoiceChannel channel) async {
  // #region channel
  await channel.setUserLimit(10);
  await channel.setBitrate(64000);

  for (final state in channel.members) {
    print('${state.userId} muet : ${state.isMute}');
  }
  // #endregion
}

Future<void> listSounds(GuildCommandContext ctx, CommandOptions options) async {
  // #region sounds_list
  final guild = await ctx.resolveServer();
  final sounds = await guild.soundboardSounds.fetch();

  final lines = sounds.values.map((sound) => '- **${sound.name}**').join('\n');

  await ctx.interaction.reply(
    builder: MessageBuilder.text(lines.isEmpty ? 'Aucun son.' : lines),
    ephemeral: true,
  );
  // #endregion
}

Future<void> manageSounds(Guild guild, String base64Mp3) async {
  // #region sounds_manage
  final sound = await guild.soundboardSounds.create(
    name: 'applaudissements',
    sound: 'data:audio/mp3;base64,$base64Mp3',
    volume: 0.8,
    emojiName: '👏',
  );

  await guild.soundboardSounds.update(sound.soundId.value, name: 'bravo');
  await guild.soundboardSounds.delete(
    sound.soundId.value,
    reason: 'Son retiré',
  );
  // #endregion
}

Future<void> voiceStatus(GuildVoiceChannel channel) async {
  // #region status
  await channel.setStatus('Soirée jeux', reason: 'Début de soirée');

  // Efface le statut.
  await channel.setStatus(null);
  // #endregion
}

void voiceStatusEvents(Client client) {
  // #region status_events
  client.events.guild.voiceChannelStatusUpdate((guild, channel, status) async {
    client.logger.info('${channel.name} : ${status ?? 'statut effacé'}');
  });

  client.events.guild.voiceChannelStartTimeUpdate((
    guild,
    channel,
    startTime,
  ) async {
    client.logger.info('${channel.name} : session démarrée à $startTime');
  });
  // #endregion
}

void requestChannelInfo(Client client, Guild guild) {
  // #region channel_info
  client.events.guild.channelInfo((guild, channels) async {
    for (final info in channels) {
      client.logger.info(
        '${info.channelId} : ${info.status}, depuis ${info.voiceStartTime}',
      );
    }
  });

  guild.requestChannelInfo();
  // #endregion
}

Future<void> voiceChat(GuildVoiceChannel channel) async {
  // #region channel_send
  await channel.send(MessageBuilder.text('La session commence.'));
  // #endregion
}
