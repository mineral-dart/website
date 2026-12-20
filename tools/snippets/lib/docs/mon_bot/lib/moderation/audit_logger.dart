import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class AuditLogger extends GuildAuditLogEvent {
  @override
  Future<void> handle(AuditLog audit) async {
    print('Journal d\'audit : ${audit.type} par ${audit.userId}');
  }
}
