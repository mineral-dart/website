import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class OnGuildMemberAdd extends GuildMemberAddEvent {
  @override
  Future<void> handle(Guild guild, Member member) async {
    // Your code here
  }
}
