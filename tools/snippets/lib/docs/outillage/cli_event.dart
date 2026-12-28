import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class OnGuildMemberAdd extends GuildMemberAddEvent {
  @override
  Future<void> handle(Member member, Guild guild) async {
    // Your code here
  }
}
