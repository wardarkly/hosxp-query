import { Generated, Insertable, Selectable, Updateable } from "kysely"

interface LabOrderTable {
  lab_order_number: number
  lab_items_code: number
  lab_order_result: string | null
  lab_order_remark: string | null
  staff: string | null
  confirm: string | null
  lab_items_name_ref: string | null
  lab_items_normal_value_ref: string | null
  specimen_code: number | null
  lab_items_sub_group_code: number | null
  order_type: string | null
  item_cost: number | null
  hos_guid: string | null
  staff_lock_result: string | null
  laborder_date: string | null
  abnormal_result: string | null
  hos_guid_ext: string | null
  check_key: string | null
  lab_result_status: number | null
  update_datetime: string | null
  lab_hist_compare_type_id: number | null
  printed: string | null
  printed_datetime: string | null
  critical_result: string | null
  check_key_a: string | null
  send_notify: string | null
}
export type LabOrder = Selectable<LabOrderTable>
export type NewLabOrder = Insertable<LabOrderTable>
export type LabOrderUpdate = Updateable<LabOrderTable>

interface LabHeadTable {
  lab_order_number: number
  doctor_code: string | null
  lab_items_group_code: number | null
  vn: string | null
  lab_head_remark: string | null
  hn: string | null
  order_date: string | null
  report_date: string | null
  reporter_name: string | null
  report_time: number | null
  confirm_specimen: string | null
  confirm_report: string | null
  department: string | null
  form_name: string | null
  sub_group_list: string | null
  order_time: number | null
  receive_date: string | null
  receive_time: number | null
  ward: string | null
  result_note: string | null
  lock_result: string | null
  result_rtf: string | null
  order_note: string | null
  lab_receive_number: number | null
  approve_staff: string | null
  anonymous: string | null
  appointment: string | null
  appointment_date: string | null
  appointment_time: number | null
  lis_order_no: string | null
  confirm_charge_money: string | null
  finance_lab_confirm: string | null
  lab_order_number_guid: string | null
  anonymous_request: string | null
  clinic: string | null
  send_to_cashier: string | null
  receive_computer: string | null
  hos_guid: string | null
  order_department: string | null
  lab_perform_status_id: number | null
  lab_room_id: number | null
  notify_depcode: string | null
  lab_priority_id: number | null
  spclty: string | null
  finance_lock: string | null
  report_lock: string | null
  report_lock_datetime: string | null
  report_lock_computer: string | null
  batch_number: number | null
  abnormal_result: string | null
  lis_tube_machine: string | null
  order_computer_name: string | null
  lis_calc_finance: string | null
  hospital_department_id: number | null
  send_mobile_msg: string | null
  order_staff: string | null
  has_manual_item: string | null
  link_lab_order_number: number | null
  specimen_code: number | null
  lab_receive: string | null
  finance_lab_clear: string | null
  receive_staff: string | null
  follow_up_vn: string | null
  lab_head_reject_type_id: number | null
  master_form_name: string | null
  doctor_ack_datetime: string | null
  entry_datetime: string | null
  update_datetime: string | null
  item_count: number | null
  lab_request_type_id: number | null
  image_count: number | null
  form_id: number | null
  master_form_id: number | null
  opd_qs_slot_id: number | null
  ref_order_code: string | null
  is_outlab: string | null
  doctor_cert_id: number | null
  report_doctor_cert_id: number | null
  lab_online_link_id: number | null
}
export type LabHead = Selectable<LabHeadTable>
export type NewLabHead = Insertable<LabHeadTable>
export type LabHeadUpdate = Updateable<LabHeadTable>

export interface DB {
  lab_order: LabOrder
  lab_head: LabHead
}
