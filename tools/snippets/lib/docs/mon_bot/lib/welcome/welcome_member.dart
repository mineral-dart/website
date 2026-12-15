// Supporting stub for the poll and welcome providers (not shown in the docs).
import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class WelcomeMember extends GuildMemberAddEvent {
  @override
  Future<void> handle(Member member, Guild guild) async {}
}
