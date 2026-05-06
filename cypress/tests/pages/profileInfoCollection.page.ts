import BasePage from './base.page';

export default class ProfileInfoCollectionPage extends BasePage {
  readonly allowCollectInfoBtn: string;
  readonly commonUrlData: string;
  readonly localClipboardData: string;
  readonly modalProfileInfoCollection: string;

  constructor() {
    super();
    this.allowCollectInfoBtn = '#confirm-btn';
    this.commonUrlData = 'BV_NUM\tSTATE\tZIP\tOBAL\tORATE\tPBAL\tRATE\tP_I\tACLAS\tPURP\tPROP_MM\t(unnamed)\tSECTION2\tNOTE_DT\tODATE\tFPDATE\tMDATE\tPDATE\tNPDATE\tASOFDT\tBV_NUM\tOCCLAS\tFICO\tFICO_DT\tOAPPR\tOSLSPRI\tOLTV\tCLTV\tBPOUSED\tBPO\tMONTHDEL\tTDEL30\tTDEL60\tTDEL90\tPAYHIST\tLOAN_TY\tMIFLAG\tMI_PERCT\t(unnamed)\t(unnamed)\tMIGROUP\tPREPAY\tBV_NUM\tPAYFREQ\tINTCOLCD\tIO_FLAG\tIO_TERM\tREMAININGIO1\tOTERM\tOATERM\tREMTERM1\tAGE1\tRETAINED\tSVC_FEE\tDOC_TYPE\tADJTYPE\tINDEXGR\t(unnamed)\tBALLOON\tRADJPER\tPADJPER\t(unnamed)\tFRCDT\t(unnamed)\tFPCDT\tBV_NUM\tMTR_PMT1\tLOCKOUT\tPRODUCT\tFPCAP\tPCAP\tMARGIN\tMINRATE\tMAXRATE\tCONV\tNEG_AM\tNEGAMPCT\tNEGAMPCTCUR\tPAYMENTCAP\tRECAST\tGROUP\tREPGR\tJunior Lien Amount\tSSECONDSP\tCombined LTV\\nb0d0i*f*\tb0d0i0f0\tb0d0i*f*\tb0d0i9f*\tb0d0i2f*\tb0d0i0f*\tb0d0i1f*\tb0d0i0f*\tb4d0i0f0\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb0d*i0f0\tb0d*i0f0\tb0d*i0f0\tb0d*i0f0\tb0d*i0f0\tb0d*i0f0\tb0d*i0f0\tb0d0i*f*\tb0d0i0f0\tb0d0i*f*\tb0d*i0f0\tb2d0i9f*\tb5d0i9f*\tb0d0i4f*\tb0d0i0f*\tb*d0i*f*\tb6d0i9f*\tb*d0i*f*\tb8d0i*f*\tb9d0i*f*\tb9d0i*f*\tb6d0i*f*\tb0d0i0f0\tb*d0i0f0\tb9d0i*f*\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb*d0i0f0\tb0d0i*f*\tb9d0i*f*\tb9d0i*f*\tb*d0i*f*\tb9d0i*f*\tb9d0i*f*\tb0d0i*f*\tb0d0i*f*\tb0d0i*f*\tb0d0i*f*\tb9d0i9f*\tb0d0i0f*\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb0d0i0f0\tb5d0i*f*\tb5d0i*f*\tb*d0i*f*\tb0d*i0f0\tb*d0i*f*\tb0d*i0f0\tb0d0i*f*\tb5d0i*f*\tb5d0i*f*\tb0d1i0f0\tb7d0i9f*\tb7d0i9f*\tb5d0i6f*\tb5d0i6f*\tb6d0i6f*\tb*d0i*f*\tb*d0i0f0\tb9d0i9f*\tb9d0i9f*\tb9d0i9f*\tb9d0i*f*\tb5d0i*f*\tb0d0i0f0\tb9d0i9f*\tb*d0i0f0\tb0d0i4f*\\nn000nNnNn\tTT\tnnnnN\tnnn000.00\tnn.Nnn\tnnnN0n.nN\tnn.Nnn\tnnnn.nn\tT\tT\tTttttt?Tttttt\t(TTTTT)\tT/TTT?T\tN/nn/n00n\tN/nn/n00n\tN/n/n00n\tN/n/n0nN\tnn/n/n00N\tnn/n/n00N\tnn/N/n00N\tn000nNnNn\tT\tNNN\tnn/N/n00N\tnNn000.00\tnn0000.00\tnn.000\tnN.nn0\t0\tnNn000.00\t0\t0\t0\t0\t000000000000\tTTTTT\tT\t0.000\tTTTT\tTTTTTTTT\t\tT\tn000nNnNn\t0\t0\t0\t0\t0\tnN0\tnN0\tnnN\tnn\t0.000\t0.nNn\tTTT\tTTTTT\tTTTTT?TTTT\tTTT\tTTTTT?TTTTTTTTTT\t0\t0\t0\tN/n/n00N\t0\tN/n/n00N\tn000nNnNn\t0\t0\t0/0\t0.000\t0.000\t0.000\t0.000\t0.000\t0\tT\t0.000\t0.000\t0.000\t0\tn\tn-TTTTTTTTT?TTTTT?TT+\tnN000.0000\tT\tNn.Nn';
    this.localClipboardData = 'loan_id\torig_date\torig_amount\tterm\tinterest_rate\tborrower_credit_score\tvehicle_model_year\\nb0d0i*f*\tb0d*i0f0\tb0d0i*f*\tb0d0i*f*\tb0d0i0f*\tb0d0i*f*\tb0d0i*f*\\nn00000000n\tn0nn-0n-0n\tnn000\tN0\tn.n\tNn0\tn0n0';
    this.modalProfileInfoCollection = '.data-profile .modal-content';
  }

  handleProfileInfoCollection(shouldCollect: boolean) {
    if (shouldCollect) {
      this.verifyElementVisible(this.modalProfileInfoCollection)
        .interceptColumnMetaRequest()
        .clickElement(this.allowCollectInfoBtn)
        .verifyColumnMetaResponse()
        .verifyExampleColumnMetaLog(this.commonUrlData);
    } else {
      this.verifyElementNotExist(this.modalProfileInfoCollection);
    }
  }
}
