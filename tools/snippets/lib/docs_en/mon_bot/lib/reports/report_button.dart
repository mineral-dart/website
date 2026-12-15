import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class ReportButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_report';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final modal = ModalBuilder('submit_report')
      ..setTitle('Report a problem')
      ..addText('Your report is sent to the moderators.')
      ..addTextInput(
        customId: 'subject',
        label: 'Subject',
        placeholder: 'In one sentence',
        maxLength: 100,
        isRequired: true,
      )
      ..addTextInput(
        customId: 'details',
        label: 'Details',
        style: TextInputStyle.paragraph,
        minLength: 10,
        maxLength: 1000,
        isRequired: true,
      );

    await ctx.interaction.modal(modal);
  }
}
