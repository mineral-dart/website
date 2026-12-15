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
    reason: 'Inappropriate language',
  );

  final guild = await member.resolveServer();
  final updated = await guild.members.get(member.id.value, force: true);
  if (updated != null && updated.timeout.isTimeout) {
    print('Timed out until ${updated.timeout.duration}');
  }

  await member.unExclude(reason: 'Timeout lifted');
  // #endregion
}

void auditLog(Client client) {
  // #region audit
  client.events.guild.auditLog((audit) async {
    client.logger.info('Audit log: ${audit.type} by ${audit.userId}');
  });
  // #endregion
}

Future<void> listRules(Guild guild) async {
  // #region rules
  final rules = await guild.settings.rulesManager.fetch();
  for (final rule in rules.values) {
    print('${rule.name}: ${rule.enabled ? 'enabled' : 'disabled'}');
  }
  // #endregion
}
