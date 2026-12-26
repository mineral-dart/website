import 'dart:io';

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
  await member.setNickname('Capitaine', reason: 'Changement demandé');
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

Future<void> updateBotProfile(Guild guild) async {
  // #region update_current
  final me = await guild.members.updateCurrent(
    nickname: 'Mineral Bot',
    avatar: Image.file(File('avatar.png')),
    banner: Image.file(File('banniere.png')),
    bio: 'Le bot du serveur.',
    reason: 'Nouveau profil',
  );
  // #endregion
  print(me.nickname);
}

Future<void> memberPermissions(Member member) async {
  // #region permissions
  final computed = await member.fetchPermissions();
  print(computed.has(Permission.manageMessages));

  final inChannel = await member.fetchPermissionsIn('1091121140090535958');
  print(inChannel.list);
  // #endregion
}

void avatarUrls(Member member) {
  // #region assets
  final avatar = member.assets.avatar;

  final still = avatar?.makeUrl(extension: ImageExtension.avif, size: 256);
  final animated = avatar?.makeUrl(
    extension: ImageExtension.avif,
    size: 256,
    animated: true,
  );
  // #endregion
  print([still, animated]);
}

Future<void> guildTag(Message message) async {
  // #region guild_tag
  final user = await message.resolveUser();
  final tag = user.primaryGuild;

  if (tag != null && tag.isEnabled == true) {
    print('${user.username} [${tag.tag}], serveur ${tag.guildId}');
  }
  // #endregion
}

Future<void> directMessage(Member member) async {
  // #region dm
  final dm = await member.createDm();
  await dm.send(MessageBuilder.text('Bonjour !'));

  final user = await member.resolveUser();
  // #endregion
  print(user);
}

Future<void> bypassVerification(Member member) async {
  // #region flags
  await member.flags.allowBypassVerification(reason: 'Membre de confiance');
  await member.flags.disallowBypassVerification();
  // #endregion
}
