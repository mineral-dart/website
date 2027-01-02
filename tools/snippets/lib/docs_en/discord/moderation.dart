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

  final guild = await member.resolveGuild();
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

Future<void> manageBans(Guild guild, User user) async {
  // #region bans
  final ban = await guild.bans.get(user.id);
  if (ban != null) {
    print(ban.reason);
    await guild.bans.remove(user.id, reason: 'Appeal accepted');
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
  print('${result.banned.length} banned, ${result.failed.length} refused');
  // #endregion
}

// #region hierarchy
Future<void> kick(GuildCommandContext ctx, CommandOptions options) async {
  final target = options.require<Member>('member');

  if (!await ctx.member.isAbove(target)) {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('This member is above you.'),
      ephemeral: true,
    );
    return;
  }

  await target.kick(reason: 'Repeated spam');
}
// #endregion

Future<void> createRule(Guild guild, GuildTextChannel alerts) async {
  // #region create_rule
  await guild.settings.rulesManager.create(
    guildId: guild.id,
    name: 'No spam',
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
