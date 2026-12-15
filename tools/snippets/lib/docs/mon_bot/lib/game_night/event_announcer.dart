import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

import 'join_button.dart';

final class EventAnnouncer with Components {
  MessageBuilder announce(String title) {
    final button = components.get<JoinButton>('event_join');

    return MessageBuilder.text(title)..addButton(button.build());
  }
}
