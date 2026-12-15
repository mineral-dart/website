import 'package:mineral/api.dart';

Future<void> getMember(Guild guild) async {
  // #region get
  final member = await guild.members.get('1091121140090535956');
  if (member == null) {
    return;
  }

  print(
    '${member.username} (${member.nickname}) a rejoint le ${member.joinedAt}',
  );
  // #endregion
}

Future<void> nickname(Member member) async {
  // #region nickname
  await member.setNickname('Capitaine', 'Changement demandé');
  // #endregion
}

Future<void> fromUser(User user, Guild guild) async {
  // #region to_member
  final member = await user.toMember(guild.id.value);
  // #endregion
  print(member);
}

Future<void> presence(Member member) async {
  // #region presence
  final presence = await member.resolvePresence();
  print(presence.status);
  // #endregion
}

// #region member_add
void welcome(Client client) {
  client.events.guild.memberAdd((member, guild) async {
    final channel = await guild.channels.resolveSystemChannel();
    await channel?.send(
      MessageBuilder.text('Bienvenue sur ${guild.name}, $member !'),
    );
  });
}
// #endregion
