import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

import 'greeter.dart';

final class GreeterProvider extends Provider {
  GreeterProvider(Client client) {
    ioc.bind<Greeter>(Greeter.new);
  }
}
