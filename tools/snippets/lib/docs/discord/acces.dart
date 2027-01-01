import 'package:mineral/api.dart';

Future<void> fromCommand(
  GuildCommandContext ctx,
  CommandOptions options,
) async {
  // #region context
  final guild = await ctx.resolveServer();
  final member = ctx.member;
  final channel = await ctx.resolveChannel<GuildTextChannel>();

  await ctx.interaction.reply(
    builder: MessageBuilder.text(
      '${member.username} sur ${guild.name}, salon ${channel?.name}',
    ),
    ephemeral: true,
  );
  // #endregion
}

void fromEvent(Client client) {
  // #region event
  client.events.guild.memberAdd((member, guild) async {
    final owner = await guild.resolveOwner();
    client.logger.info('${member.username} a rejoint ${guild.name} ($owner)');
  });
  // #endregion
}

Future<void> byId(Guild guild) async {
  // #region by_id
  final member = await guild.members.get('1091121140090535956');
  final role = await guild.roles.get('1091121140090535957');
  final channel = await guild.channels.get<GuildTextChannel>(
    '1091121140090535958',
  );
  // #endregion
  print([member, role, channel]);
}

Future<void> forced(Guild guild) async {
  // #region force
  final member = await guild.members.get('1091121140090535956', force: true);
  // #endregion
  print(member);
}
