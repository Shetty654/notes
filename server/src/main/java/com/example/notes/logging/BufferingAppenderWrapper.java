package com.example.notes.logging;

import ch.qos.logback.core.Appender;
import ch.qos.logback.core.UnsynchronizedAppenderBase;

import java.util.ArrayList;

public class BufferingAppenderWrapper<E> extends UnsynchronizedAppenderBase<E> {

    private final ArrayList<E> eventBuffer = new ArrayList<>(1024);
    private Appender<E> delegate;

    @Override
    protected void append(E event) {
        synchronized (eventBuffer) {
            if (delegate != null) {
                delegate.doAppend(event);
            }
            else {
                eventBuffer.add(event);
            }
        }
    }

    public void setDelegateAndReplayBuffer(Appender<E> delegate) {
        synchronized (eventBuffer) {
            this.delegate = delegate;
            for (E event : this.eventBuffer) {
                delegate.doAppend(event);
            }
            this.eventBuffer.clear();
        }
    }

}
