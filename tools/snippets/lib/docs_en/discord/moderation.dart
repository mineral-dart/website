import 'package:mineral/api.dart';

Future<void> sanctions(Member member) async {
  // #region kick
  await member.kick(reason: 'Spam');
  // #endregion

  // #region ban
  await member.ban(
    deleteSince: const Duration(days: 1),
    reason: 'Repeated spam',
  );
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
  if (updated != null && updated.isExcluded) {
    print('Timed out until ${updated.excludedUntil}');
  }

  await member.unExclude(reason: 'Timeout lifted');
  // #endregion
}

Future<void> excludeWithBuilder(Member member) async {
  // #region exclusion
  await member.edit(
    MemberBuilder(exclude: Exclusion.set(duration: const Duration(hours: 1))),
    reason: 'Forced break',
  );

  await member.edit(MemberBuilder(exclude: Exclusion.remove));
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

void auditReorganization(Client client) {
  // #region audit_types
  client.events.guild.auditLog((audit) async {
    switch (audit.type) {
      case AuditLogType.channelPositionUpdate:
      case AuditLogType.rolePositionUpdate:
        client.logger.info('Channels or roles reordered by ${audit.userId}');
      case AuditLogType.voiceChannelStatusCreate:
      case AuditLogType.voiceChannelStatusDelete:
        client.logger.info('Voice status changed by ${audit.userId}');
      default:
        break;
    }
  });
  // #endregion
}
