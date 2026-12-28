import 'package:mineral/api.dart';

final class RoleCommand implements CommandDeclaration {
  Future<void> handleList(
    GuildCommandContext ctx,
    CommandOptions options,
  ) async {
    // Your code here
  }
  Future<void> handleColorSet(
    GuildCommandContext ctx,
    CommandOptions options,
  ) async {
    // Your code here
  }
  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('role')
      ..setDescription('Manage roles')
      ..addSubCommand((command) {
        command
          ..setName('list')
          ..setDescription('List the roles')
          ..setHandle(handleList);
      })
      ..createGroup((group) {
        group
          ..setName('color')
          ..setDescription('Manage colors')
          ..addSubCommand((command) {
            command
              ..setName('set')
              ..setDescription('Set the color')
              ..setHandle(handleColorSet);
          });
      });
  }
}
