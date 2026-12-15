import 'package:mineral/api.dart';

Future<void> listRoles(Guild guild) async {
  // #region list
  final roles = await guild.roles.fetch();
  for (final role in roles.values) {
    print('${role.name} : position ${role.position}');
  }

  final moderator = await guild.roles.get('1091121140090535957');
  // #endregion
  print(moderator);
}

Future<void> createRole(Guild guild) async {
  // #region create
  final role = await guild.roles.create(
    name: 'Modérateur',
    permissions: [Permission.kickMembers, Permission.manageMessages],
    color: Color.blue_500,
    hoist: true,
    mentionable: true,
    reason: 'Nouvelle équipe de modération',
  );
  // #endregion
  print(role.id);
}

Future<void> updateRole(Role role) async {
  // #region update
  await role.update(
    name: 'Modération',
    color: Color.green_500,
    reason: 'Nouveau nom',
  );

  await role.delete(reason: 'Rôle inutilisé');
  // #endregion
}

Future<void> memberRoles(Member member) async {
  // #region member
  await member.roles.add('1091121140090535957', reason: 'Promotion');
  await member.roles.remove('1091121140090535961');

  final roles = await member.roles.fetch();
  print(roles.values.map((role) => role.name));
  // #endregion
}

Future<void> syncRoles(Member member) async {
  // #region sync
  await member.roles.sync(['1091121140090535957', '1091121140090535962']);
  await member.roles.clear(reason: 'Réinitialisation');
  // #endregion
}
