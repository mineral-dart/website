import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

import 'greeter.dart';

final class HelloCommand implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    final greeter = ioc.resolve<Greeter>();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(greeter.greet(ctx.member.username)),
    );
  }

  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('hello')
    ..setDescription('Vous salue')
    ..setHandle(handle);
}
