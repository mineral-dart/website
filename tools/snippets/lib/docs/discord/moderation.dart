import 'package:mineral/api.dart';


Future<void> sanctions(Member member) async {
  // #region kick
  await member.kick(reason: 'Spam');
  // #endregion

  // #region ban
  await member.ban(deleteSince: const Duration(days: 1));
  // #endregion
}

Future<void> timeout(Member member) async {
  // #region timeout
  await member.exclude(
    duration: const Duration(minutes: 10),
    reason: 'Langage inapproprié',
  );

  final guild = await member.resolveServer();
  final updated = await guild.members.get(member.id.value, force: true);
  if (updated != null && updated.timeout.isTimeout) {
    print('Exclu jusqu\'au ${updated.timeout.duration}');
  }

  await member.unExclude(reason: 'Exclusion levée');
  // #endregion
}

void auditLog(Client client) {
  // #region audit
  client.events.guild.auditLog((audit) async {
    client.logger.info('Journal d\'audit : ${audit.type} par ${audit.userId}');
  });
  // #endregion
}

Future<void> listRules(Guild guild) async {
  // #region rules
  final rules = await guild.settings.rulesManager.fetch();
  for (final rule in rules.values) {
    print('${rule.name} : ${rule.enabled ? 'active' : 'inactive'}');
  }
  // #endregion
}

