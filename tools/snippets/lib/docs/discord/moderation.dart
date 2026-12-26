import 'package:mineral/api.dart';

Future<void> sanctions(Member member) async {
  // #region kick
  await member.kick(reason: 'Spam');
  // #endregion

  // #region ban
  await member.ban(deleteSince: const Duration(days: 1), reason: 'Spam répété');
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
  if (updated != null && updated.isExcluded) {
    print('Exclu jusqu\'au ${updated.excludedUntil}');
  }

  await member.unExclude(reason: 'Exclusion levée');
  // #endregion
}

Future<void> excludeWithBuilder(Member member) async {
  // #region exclusion
  await member.edit(
    MemberBuilder(exclude: Exclusion.set(duration: const Duration(hours: 1))),
    reason: 'Pause forcée',
  );

  await member.edit(MemberBuilder(exclude: Exclusion.remove));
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

void auditReorganization(Client client) {
  // #region audit_types
  client.events.guild.auditLog((audit) async {
    switch (audit.type) {
      case AuditLogType.channelPositionUpdate:
      case AuditLogType.rolePositionUpdate:
        client.logger.info('Salons ou rôles réordonnés par ${audit.userId}');
      case AuditLogType.voiceChannelStatusCreate:
      case AuditLogType.voiceChannelStatusDelete:
        client.logger.info('Statut vocal modifié par ${audit.userId}');
      default:
        break;
    }
  });
  // #endregion
}
