import 'package:mineral/api.dart';

final class RequireStaff implements Guard {
  final Snowflake roleId;

  RequireStaff(this.roleId);

  @override
  MessageBuilder? check(GuardedInteraction interaction) {
    if (interaction.roleIds.contains(roleId)) {
      return null;
    }
    return MessageBuilder.text('Cette commande est réservée à l\'équipe.');
  }
}
