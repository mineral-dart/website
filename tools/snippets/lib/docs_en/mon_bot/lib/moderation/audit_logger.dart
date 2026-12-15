import 'package:mineral/events.dart';

final class AuditLogger extends GuildAuditLogEvent {
  @override
  Future<void> handle(audit) async {
    print('Audit log: ${audit.type} by ${audit.userId}');
  }
}
