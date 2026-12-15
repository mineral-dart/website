import 'dart:io';

import 'package:mineral/api.dart';

void subCommands(Client client) {
  // #region sub_commands
  client.commands.declare((command) {
    command
      ..setName('admin')
      ..setDescription('Server administration')
      ..addSubCommand((sub) {
        sub
          ..setName('status')
          ..setDescription('Show the bot status')
          ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
            await ctx.interaction.reply(
              builder: MessageBuilder.text('All good.'),
            );
          });
      })
      ..createGroup((group) {
        group
          ..setName('members')
          ..setDescription('Manage members')
          ..addSubCommand((sub) {
            sub
              ..setName('kick')
              ..setDescription('Kick a member')
              ..addOption(Option.user(
                name: 'member',
                description: 'Member to kick',
                required: true,
              ))
              ..setHandle(kick);
          });
      });
  });
  // #endregion
}

Future<void> kick(GuildCommandContext ctx, CommandOptions options) async {
  final member = options.require<Member>('member');
  await member.kick(reason: 'Requested by ${ctx.member.username}');
  await ctx.interaction.reply(
    builder: MessageBuilder.text('${member.username} was kicked.'),
  );
}

// #region declaration
final class StatusSubCommand implements SubCommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    await ctx.interaction.reply(builder: MessageBuilder.text('All good.'));
  }

  @override
  SubCommandBuilder build() {
    return SubCommandBuilder()
      ..setName('status')
      ..setDescription('Show the bot status')
      ..setHandle(handle);
  }
}

final class AdminCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('admin')
      ..setDescription('Server administration')
      ..registerSubCommand(StatusSubCommand.new);
  }
}
// #endregion

void fromFile(Client client) {
  // #region file
  client.commands.define((command) {
    command
      ..using(File('commands/admin.json'))
      ..setHandler('admin.status', (GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(builder: MessageBuilder.text('All good.'));
      })
      ..setHandler('admin.members.kick', kick);
  });
  // #endregion
}
