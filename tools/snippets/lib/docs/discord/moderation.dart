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

  final guild = await member.resolveGuild();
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

Future<void> manageBans(Guild guild, User user) async {
  // #region bans
  final ban = await guild.bans.get(user.id);
  if (ban != null) {
    print(ban.reason);
    await guild.bans.remove(user.id, reason: 'Recours accepté');
  }

  final bans = await guild.bans.fetch(limit: 100);
  print(bans.length);
  // #endregion
}

Future<void> bulkBan(Guild guild, List<Snowflake> raiders) async {
  // #region bulk_ban
  final result = await guild.bans.addAll(
    raiders,
    deleteSince: const Duration(hours: 1),
    reason: 'Raid',
  );
  print('${result.banned.length} bannis, ${result.failed.length} refusés');
  // #endregion
}

// #region hierarchy
Future<void> kick(GuildCommandContext ctx, CommandOptions options) async {
  final target = options.require<Member>('member');

  if (!await ctx.member.isAbove(target)) {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ce membre est au-dessus de vous.'),
      ephemeral: true,
    );
    return;
  }

  await target.kick(reason: 'Spam répété');
}
// #endregion

Future<void> createRule(Guild guild, GuildTextChannel alerts) async {
  // #region create_rule
  await guild.settings.rulesManager.create(
    guildId: guild.id,
    name: 'Pas de spam',
    eventType: AutoModerationEventType.messageSend,
    triggerType: TriggerType.spam,
    actions: [
      Action(type: ActionType.blockMessage),
      Action(
        type: ActionType.sendAlertMessage,
        metadata: ActionMetadata(channelId: alerts.id),
      ),
    ],
  );
  // #endregion
}
