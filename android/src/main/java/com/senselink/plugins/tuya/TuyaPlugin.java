package com.senselink.plugins.tuya;

import com.getcapacitor.Logger;

public class TuyaPlugin {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
