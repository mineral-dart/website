
import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

import 'welcome_member.dart';

final class WelcomeProvider extends Provider with Logger {
  final Client _client;

  WelcomeProvider(this._client) {
    _client.register<WelcomeMember>(WelcomeMember.new);
  }

  @override
  Future<void> ready() async {
    logger.info('WelcomeProvider : prêt');
  }

  @override
  Future<void> dispose() async {
    logger.info('WelcomeProvider : arrêté');
  }
}
